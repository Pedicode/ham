import React, { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import Button from "./Buttom";

type GeoData = {
  ip: string;
  country_name: string;
  country_code: string;
  city: string;
};
type Props = {
  children: React.ReactNode;
};
const CheckVpn = ({ children }: Props) => {
  const [geo, setGeo] = useState<GeoData | null>(null);
  const [vpnActive, setVpnActive] = useState<boolean | null>(null);
  const [error, setError] = useState<string | null>(null);

  const checkVpn = async () => {
    try {
      const res = await fetch("https://free.freeipapi.com/api/json");

      if (!res.ok) {
        throw new Error(`Server responded with status ${res.status}`);
      }

      const data = await res.json();

      setGeo({
        ip: data.ipAddress,
        country_name: data.countryName,
        country_code: data.countryCode,
        city: data.cityName
      });

      setVpnActive(data.countryCode !== "IR");
    } catch (err) {
      setError("خطا در دریافت اطلاعات IP");
      setVpnActive(null);
    }
  };

  useEffect(() => {
    checkVpn();
  }, []);
  const onSubmit = () => {
    checkVpn();
  };
  // صفحه مخصوص هشدار
  if (vpnActive === true) {
    return (
      <View style={styles.container}>
        <Text style={styles.vpnAlert}>⚠️ دسترسی مسدود شد</Text>
        <Text style={{ textAlign: "center" }}>
          لطفاً فیلترشکن یا VPN خود را خاموش کنید تا بتوانید از برنامه استفاده
          کنید.
        </Text>
        <Button
          title={"خاموش کردم و دوباره امتحان می‌کنم"}
          onPress={onSubmit}
        />
      </View>
    );
  }

  // در حال بررسی
  if (vpnActive === null) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" />
        <Text>در حال بررسی اتصال اینترنت...</Text>
        {error && <Text style={{ color: "red" }}>{error}</Text>}
      </View>
    );
  }

  // ✅ محتوای اصلی اپلیکیشن در صورتی که VPN خاموش باشد
  return <>{children}</>;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
    padding: 20
  },
  vpnAlert: {
    fontSize: 18,
    fontFamily: "Shabnam",
    fontWeight: "bold",
    color: "red",
    marginBottom: 10
  }
});
export default CheckVpn;
