"use server";

import { z } from "zod";
import { createUserSchema } from "../schemas";
import { ProfileState, SignInState, SignUpState } from "../types";
import { auth } from "../auth";

export async function actionSignUp(
  previousState: SignUpState,
  formData: FormData,
) {
  const rawFormData = {
    username: formData.get("username"),
    email: formData.get("email"),
    password: formData.get("password"),
    repeatPassword: formData.get("repeatPassword"),
  };

  const validatedFormData = createUserSchema.safeParse({
    username: rawFormData.username,
    email: rawFormData.email,
    password: rawFormData.password,
    repeatPassword: rawFormData.repeatPassword,
  });

  if (!validatedFormData.success) {
    const fieldErrs = z.treeifyError(validatedFormData.error);

    return {
      username: rawFormData.username as string,
      email: rawFormData.email as string,
      errors: {
        username: fieldErrs.properties?.username?.errors,
        email: fieldErrs.properties?.email?.errors,
        password: fieldErrs.properties?.password?.errors,
        repeatPassword: fieldErrs.properties?.repeatPassword?.errors,
      },
      success: false,
    };
  }

  const data = await auth.api.signUpEmail({
    body: {
      email: validatedFormData.data.email,
      password: validatedFormData.data.password,
      name: validatedFormData.data.username,
    },
  });

  if (data) {
    return {
      username: "",
      email: "",
      success: true,
    };
  }

  return {
    username: "",
    email: "",
    success: false,
  };
}

export async function actionSignIn(
  previousState: SignInState,
  formData: FormData,
) {
  const b = await auth.api.signInEmail({
    body: {
      email: formData.get("email") as string,
      password: formData.get("password") as string,
    },
  });

  if (b) {
    return { email: "", password: "", success: true };
  }

  return { email: "", password: "", success: false };
}


export async function actionSaveProfile(previousState: ProfileState, formData: FormData) {
  const b = await auth.api.updateUser({
    body: {
      name: formData.get("username") as string,
      dateOfBirth: new Date(formData.get("dateOfBirth") as string),
      gender: formData.get("gender") as string,
    }
  });

  console.log(b)
  if (b) {
    return {
      username: "",
      name: "",
      dateOfBirth: "",
      gender: "",
      success: true
    }
  }

  return {
    username: "",
    name: "",
    dateOfBirth: "",
    gender: "",
    success: false
  }
}
