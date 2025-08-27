import { useEffect, useRef, useState } from "react";
import { View, Text, Pressable, Alert } from "react-native";
import { Camera, CameraType } from "expo-camera";
import { Audio, VideoQuality } from "expo-av";
import { useRouter } from "expo-router";

export default function RecordScreen() {
  const router = useRouter();
  const cameraRef = useRef<Camera | null>(null);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [cameraType, setCameraType] = useState<CameraType>("front");

  useEffect(() => {
    (async () => {
      try {
        const { status: cam } = await Camera.requestCameraPermissionsAsync();
        const { status: mic } = await Audio.requestPermissionsAsync();
        setHasPermission(cam === "granted" && mic === "granted");
        // iOS: engedélyezd a hangfelvételt
        await Audio.setAudioModeAsync({
          allowsRecordingIOS: true,
          playsInSilentModeIOS: true,
          interruptionModeIOS: 1
        });
      } catch (e) {
        console.error(e);
        setHasPermission(false);
      }
    })();
  }, []);

  const start = async () => {
    if (!cameraRef.current || isRecording) return;
    try {
      setIsRecording(true);
      const video = await cameraRef.current.recordAsync({
        maxDuration: 30, // mp
        mute: false,
        quality: VideoQuality["720p"]
      });
      setIsRecording(false);
      if (video?.uri) {
        // Review képernyőre visszük a videó URI-t
        router.push({ pathname: "/review", params: { uri: video.uri } });
      }
    } catch (e: any) {
      console.error(e);
      setIsRecording(false);
      Alert.alert("Hiba", "A felvétel nem sikerült.");
    }
  };

  const stop = async () => {
    if (!cameraRef.current || !isRecording) return;
    try {
      await cameraRef.current.stopRecording();
    } catch (e) {
      console.error(e);
    }
  };

  if (hasPermission === null) {
    return (
      <View className="flex-1 items-center justify-center bg-[#0B0B0F]">
        <Text className="text-white">Engedélyek ellenőrzése…</Text>
      </View>
    );
  }

  if (hasPermission === false) {
    return (
      <View className="flex-1 items-center justify-center bg-[#0B0B0F] px-6">
        <Text className="text-white text-center mb-4">
          Kamera és mikrofon engedély szükséges a felvételhez.
        </Text>
        <Pressable
          onPress={async () => {
            const { status: cam } = await Camera.requestCameraPermissionsAsync();
            const { status: mic } = await Audio.requestPermissionsAsync();
            setHasPermission(cam === "granted" && mic === "granted");
          }}
          className="bg-brand px-5 py-3 rounded-2xl"
        >
          <Text className="text-white font-semibold">Engedélyek kérése</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-black">
      <Camera
        ref={cameraRef}
        style={{ flex: 1 }}
        type={cameraType}
        ratio="16:9"
      />

      <View className="absolute bottom-8 left-0 right-0 items-center">
        <View className="flex-row items-center justify-center gap-6">
          <Pressable
            onPress={() =>
              setCameraType((t) => (t === "front" ? "back" : "front"))
            }
            className="bg-neutral-800/70 px-4 py-3 rounded-full"
          >
            <Text className="text-white">Kamera váltás</Text>
          </Pressable>

          {!isRecording ? (
            <Pressable
              onPress={start}
              className="w-20 h-20 rounded-full bg-red-600 items-center justify-center"
            >
              <Text className="text-white font-bold">REC</Text>
            </Pressable>
          ) : (
            <Pressable
              onPress={stop}
              className="w-20 h-20 rounded-full bg-neutral-900 border-4 border-red-600 items-center justify-center"
            >
              <Text className="text-white font-bold">STOP</Text>
            </Pressable>
          )}
        </View>

        <Text className="text-neutral-300 text-xs mt-3">
          Maximum 30 mp • Javasolt: 10–20 mp
        </Text>
      </View>
    </View>
  );
}
