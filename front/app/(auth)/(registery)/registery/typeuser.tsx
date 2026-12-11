import Container from "@/components/Container";
import ItemTypeUser from "@/components/auth/ItemTypeUser";
import RegHeader from "@/components/auth/RegHeader";
import { TextContain } from "@/constants/TextContain";
import { Media } from "@/ui/media.class";
import React from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View
} from "react-native";

type Props = {};
const media = new Media();
const SelectType = (props: Props) => {
  const { width } = useWindowDimensions();

  return (
    <Container>
      <RegHeader
        title={TextContain.auth.reg.registery_title}
        sub_title={TextContain.auth.reg.select_type_user}
        titleBack={TextContain.back}
        row={Platform.OS === "web" ? "row-reverse" : "row"}
        width_item={width / 2}
        image={require("@/assets/images/ham.png")}
      />
      <ScrollView
        scrollEnabled={true}
        style={{ flex: 1, paddingBottom: 50 }}
        showsHorizontalScrollIndicator={false}
      >
        <View style={styles.form}>
          <ItemTypeUser
            title={TextContain.auth.reg.user.driver.title}
            description={TextContain.auth.reg.user.driver.des}
            image={require("@/assets/images/truck_icon.png")}
            index={1}
            path={"/(auth)/(registery)/registery/reg_deriver"}
            shared="driver"
          />
          <ItemTypeUser
            title={TextContain.auth.reg.user.orgna.title}
            description={TextContain.auth.reg.user.orgna.des}
            image={require("@/assets/images/organ_icon.png")}
            index={3}
            path={"/(auth)/(registery)/registery/reg_organization"}
          />
          <ItemTypeUser
            title={TextContain.auth.reg.user.fixing.title}
            description={TextContain.auth.reg.user.fixing.des}
            image={require("@/assets/images/fix_icon.png")}
            index={2}
            path={"/(auth)/(registery)/registery/reg_repairman"}
          />
          <ItemTypeUser
            title={TextContain.auth.reg.user.technician.title}
            description={TextContain.auth.reg.user.technician.des}
            image={require("@/assets/images/title_icon_auth.png")}
            index={2}
            path={"/(auth)/(registery)/registery/req_technicians"}
          />
        </View>
      </ScrollView>
    </Container>
  );
};

export default SelectType;

const styles = StyleSheet.create({
  image: {
    width: 120,
    height: 120,
    marginVertical: 20
  },
  form: {
    flex: 1,

    justifyContent: "center",
    alignItems: "center",
    gap: 10
  }
});
