import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import * as Yup from "yup"; 
import Screen from "../components/Screen";
import Form from "../components/forms/Form";
import FormField from "../components/forms/FormField";
import SubmitButton from "../components/forms/SubmitButton";

const validationSchema = Yup.object().shape({
  email: Yup.string().required().email().label("Email"),
  password: Yup.string().required().min(4).label("Password"),
});

function RegisterScreen(props) {

  return (
    <Screen style={styles.container}>
      <Text style={styles.welcomeText}>Sign Up to IBM's Application!</Text>

      <Form
        initialValues={{ email: "", password: "" }}
        onSubmit={(values) => console.log(values)}
        validationSchema={validationSchema}
      >
        {/* Email field with label */}
        <Text style={styles.label}>Email</Text>
        <FormField
          autoCapitalize="none"
          autoCorrect={false}
          icon="email"
          keyboardType="email-address"
          name="email"
          placeholder="E.g. John_McNamara@IBM.com"
          textContentType="emailAddress"
        />

        {/* Password field with label */}
        <Text style={styles.label}>Password</Text>
        <FormField
          autoCapitalize="none"
          autoCorrect={false}
          icon="lock"
          name="password"
          placeholder="E.g. Masterinventor244"
          secureTextEntry
          textContentType="password"
        />

        <SubmitButton title="Login" />
      </Form>

      {/* Register text with clickable and underlined "Register" */}
      <TouchableOpacity onPress={() => navigation.navigate("LoginScreen")}>
        <Text style={styles.registerText}>
          Not a user yet? <Text style={styles.registerLink}>Login</Text>
        </Text>
      </TouchableOpacity>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
    backgroundColor: "#3F5BFC",
  },
  welcomeText: {
    fontSize: 50,
    fontWeight: "normal",
    color: "#fff",
    textAlign: "left",
    marginTop: 5,
    marginBottom: 50,
  },
  label: {
    fontSize: 16,
    color: "#fff",
    marginBottom: 5,
  },
  registerText: {
    fontSize: 16,
    color: "#fff",
    textAlign: "center",
    marginTop: 20,
  },
  registerLink: {
    textDecorationLine: "underline",
  },
  logo: {
    width: 80,
    height: 80,
    alignSelf: "center",
    marginTop: 10,
    marginBottom: 20,
  },
});

export default RegisterScreen;
