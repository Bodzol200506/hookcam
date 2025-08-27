import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { View, Text, Alert } from "react-native";
import { Video, ResizeMode } from "expo-av";
import Button from "../components/Button";

export default function ReviewScreen() {
  const router = useRouter();
  const { uri } = useLocalSearchParams<{ uri?: string }>();
  const videoRef = useRef<Video>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!uri) {
      Alert.alert("Nincs videó", "Vedd fel újra a klipet.");
      router.replace("/record");
    }
  }, [uri]);

  if (!uri) return null;

  return (
    <View className="flex-1 bg-[#0B0B0F]">
      <View className="flex-1 items-center justify-center">
        <Video
          ref={videoRef}
          source={{ uri }}
          style={{ width: "100%", aspectRatio: 9 / 16, backgroundColor: "black" }}
          resizeMode={ResizeMode.CONTAIN}
          useNativeControls
          onLoad={() => setReady(true)}
        />
      </View>

      <View className="px-6 pb-8 gap-3">
        <Button onPress={() => router.replace("/record")} variant="ghost">
          Új felvétel
        </Button>
        <Button
          onPress={() =>
            Alert.alert(
              "Elemzés hamarosan",
              "A következő lépésben bekötjük a transzkriptet (Whisper/Deepgram) és a HookScore v0-t."
            )
          }
          disabled={!ready}
        >
          Elemezd a hookot (következő lépés)
        </Button>
      </View>
    </View>
  );
}
