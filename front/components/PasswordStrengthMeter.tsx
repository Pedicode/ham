import React from "react";
import { View } from "react-native";

type Props = {
  password: string;
};

const getPasswordScore = (password: string) => {
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[\W_]/.test(password)) score++;
  return score; // 0 to 5
};

export const PasswordStrengthMeter: React.FC<Props> = ({ password }) => {
  const score = getPasswordScore(password);
  const totalBars = 5;

  const colors = ["#e53935", "#fb8c00", "#fdd835", "#1e88e5", "#43a047"]; // قرمز تا سبز

  return (
    <View style={{ flexDirection: "row", gap: 4, marginVertical: 8 }}>
      {Array.from({ length: totalBars }).map((_, index) => (
        <View
          key={index}
          style={{
            flex: 1,
            height: 8,
            borderRadius: 4,
            backgroundColor: index < score ? colors[index] : "#000"
          }}
        />
      ))}
    </View>
  );
};
