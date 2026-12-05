import * as Device from "expo-device";
import { Platform, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View>
        <Text style={styles.heading}>
          What time would you{"\n"}like to meditate?
        </Text>
        <Text style={styles.description}>
          Any time you can choose but we recommend
          {"\n"}first thing in the morning.
        </Text>
      </View>

      <View style={styles.timeBox}>
        <View style={styles.time}>
          <Text style={styles.faded}>9</Text>
          <Text style={styles.normal}>10</Text>
          <Text style={styles.selected}>11</Text>
          <Text style={styles.normal}>12</Text>
          <Text style={styles.faded}>1</Text>
        </View>

        <View style={styles.time}>
          <Text style={styles.faded}>28</Text>
          <Text style={styles.normal}>29</Text>
          <Text style={styles.selected}>30</Text>
          <Text style={styles.normal}>31</Text>
          <Text style={styles.faded}>32</Text>
        </View>

        <View style={styles.time}>
          <Text style={styles.faded}> </Text>
          <Text style={styles.normal}> </Text>
          <Text style={styles.selected}>AM</Text>
          <Text style={styles.normal}>PM</Text>
          <Text style={styles.faded}> </Text>
        </View>
      </View>

      <View>
        <Text style={styles.heading}>
          Which day would you like to meditate?
        </Text>
        <Text style={styles.description}>
          Everyday is best, but we recommend picking
          {"\n"}at least five.
        </Text>
      </View>

      <View style={styles.days}>

        <View style={styles.selectedDay}>
          <Text style={styles.selectedText}>SU</Text>
        </View>

        <View style={styles.selectedDay}>
          <Text style={styles.selectedText}>M</Text>
        </View>

        <View style={styles.selectedDay}>
          <Text style={styles.selectedText}>T</Text>
        </View>

        <View style={styles.selectedDay}>
          <Text style={styles.selectedText}>W</Text>
        </View>

        <View style={styles.unselectedDay}>
          <Text style={styles.unselectedText}>TH</Text>
        </View>

        <View style={styles.unselectedDay}>
          <Text style={styles.unselectedText}>F</Text>
        </View>

        <View style={styles.selectedDay}>
          <Text style={styles.selectedText}>S</Text>
        </View>

      </View>

      <View style={styles.buttons}>
        <View style={styles.saveButton}>
          <Text style={styles.saveText}>SAVE</Text>
        </View>
        <View style={styles.nothanksButton}>
          <Text style={styles.nothanksText}>N0 THANKS</Text>
        </View>
      </View>

      <View style={styles.bar}></View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    paddingHorizontal: 10,
    paddingVertical: 50,
  },

  heading: {
    fontSize: 25,
    color: "#333333",
    fontWeight: 800,
    marginHorizontal: 15,
    lineHeight: 30,
  },

  description: {
    fontSize: 15,
    color: "#919196",
    marginHorizontal: 15,
    marginVertical: 12,
    lineHeight: 20,
  },

  timeBox: {
    height: 140,
    width: '100%',
    backgroundColor: "#c3cff0",
    borderRadius: 17,
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
    paddingHorizontal: 30,
    marginVertical: 10,
    marginBottom: 20,
    position: 'relative',
  },

  time: {
    alignContent: "center",
    justifyContent: "center",
    gap: 5,
  },

  faded: {
    fontWeight: 800,
    fontSize: 15,
    color: "#b4b4bdad",
  },

  normal: {
    fontWeight: 900,
    fontSize: 18,
    color: "#85858aa8",
  },

  selected: {
    fontSize: 18,
    color: "#212129",
    fontWeight: 900,
  },

  days: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 25,
    marginHorizontal: 15,
  },

  selectedDay: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#424141",
    borderRadius: 25,
  },

  unselectedDay: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#d8d7d7ab",
    borderRadius: 25,
  },

  selectedText: {
    fontSize: 14,
    fontWeight: 500,
    color: "white",
  },

  unselectedText: {
    fontSize: 14,
    fontWeight: 500,
    color: "#9c9c9cab",
  },

  buttons: {},
  saveButton: {
    backgroundColor: "#a1afee",
    paddingVertical: 18,
    marginHorizontal: 20,
    marginTop: 60,
    borderRadius: 50,
  },

  saveText: {
    fontSize: 16,
    color: "white",
    textAlign: "center",
    fontWeight: 600,
  },

  nothanksButton: {
    backgroundColor: "white",
    marginHorizontal: 20,
    marginTop: 15,
  },

  nothanksText: {
    fontSize: 16,
    color: "#222121c0",
    textAlign: "center",
    fontWeight: 600,
  },

  bar: {
    padding: 3,
    backgroundColor: "#babed386",
    marginTop: 120,
    marginHorizontal: 90,
    borderRadius: 10,
  },

});
