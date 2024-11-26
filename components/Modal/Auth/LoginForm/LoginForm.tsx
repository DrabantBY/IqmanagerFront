import { LoginIcon } from "@heroicons/react/outline";
import { Field, Form, Formik } from "formik";
import { useTranslation } from "next-i18next";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import * as Yup from "yup";
import {
  clearLSBasket,
  getLSBasketIds,
} from "../../../../hooks/lsBasket/LSBasket";
import {
  clearLSFavorites,
  getLsFavoritesIds,
} from "../../../../hooks/lsFavorites/LSFavorites";
import { fetchHeaderData } from "../../../../store/HeaderData/headerSlice";
import { toggleModalOn } from "../../../../store/Modal/modalSlice";
import { AppState } from "../../../../store/store";
import ModalHeader from "../../Components/ModalHeader";
import ModalWrapper from "../../Components/ModalWrapper";
import CustomFormikPasswordField from "../../Formik/Fields/CustomFormikPasswordField";
import CustomFormikPhoneField from "../../Formik/Fields/CustomFormikPhoneField";
import LoginModalFooter from "./LoginModalFooter";

const LoginForm = () => {
  const dispatch = useDispatch();
  const header = useSelector((state: AppState) => state.header);
  const headerData = header.data;
  const initialValues = {
    phone: "",
    password: "",
    passwordHidden: true,
  };
  useEffect(() => {
    if (headerData && headerData.name) {
      dispatch(toggleModalOn("SUCCESS"));
    } else if (header.isLoggedIn && !headerData.name) {
      const timer = setTimeout(() => {
        dispatch(toggleModalOn("REGISTER_PERSONAL_DATA"));
      }, 1000);
      return () => {
        clearTimeout(timer);
      };
    }
  }, [headerData, dispatch, header.isLoggedIn]);
  const { t } = useTranslation("modals");
  const [loginError, setLoginError] = useState("");
  const handleSubmit = async (values: { phone: string; password: string }) => {
    try {
      if (values.phone && values.password) {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_SERVER_BASE}/api/authenticate`,
          {
            method: "POST",
            credentials: "include",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              username: values.phone,
              password: values.password,
            }),
          }
        );
        if (res.ok && res.status === 200) {
          await handleAddLocalOrders();
          await handleAddLocalFavorites();
          dispatch(fetchHeaderData());
          // setLoginSuccess(true);
        } else if (res.status === 401) {
          setLoginError(t("login-fail"));
        } else {
          setLoginError(t("connection-error"));
        }
      }
    } catch (error) {
      setLoginError(t("connection-error"));
    }
  };
  return (
    <ModalWrapper shouldBeWide={false}>
      <ModalHeader styles="uppercase" title={t("LOGIN")}>
        <LoginIcon className="relative h-8 w-8 ml-2" />
      </ModalHeader>
      <Formik
        initialValues={initialValues}
        onSubmit={(values) => handleSubmit(values)}
        validationSchema={Yup.object().shape({
          phone: Yup.string().required("").min(6, ""),
          password: Yup.string().required(""),
          passwordHidden: Yup.bool(),
        })}
      >
        {({ errors }) => {
          return (
            <>
              {/* {JSON.stringify(values)} */}
              {loginError && (
                <div className="w-full h-auto p-4 bg-red-500/80 mb-4 rounded flex items-center justify-center">
                  <div className="text-white text-sm font-medium">
                    {loginError}
                  </div>
                </div>
              )}
              <Form className="w-full">
                <Field
                  component={CustomFormikPhoneField}
                  name={"phone"}
                  label={t("phone")}
                />
                <Field
                  component={CustomFormikPasswordField}
                  showPasswordFieldName={"showPassword"}
                  name={"password"}
                  label={t("password")}
                />
                <LoginModalFooter />
              </Form>
            </>
          );
        }}
      </Formik>
    </ModalWrapper>
  );
};

export default LoginForm;

const handleAddLocalOrders = async () => {
  const ids = getLSBasketIds();
  if (ids.length === 0) {
    return;
  }
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_SERVER_BASE}/api/addOrderElArr`,
      {
        method: "POST",
        credentials: "include",
        body: JSON.stringify(ids),
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    if (res.ok) {
      console.log("added basket ids");
      clearLSBasket();
    } else {
      console.log("failed to add basket ids");
    }
  } catch (error) {
    console.log(error);
  }
};
const handleAddLocalFavorites = async () => {
  const ids = getLsFavoritesIds();
  if (ids.length === 0) {
    return;
  }
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_SERVER_BASE}/api/addFArr`,
      {
        method: "POST",
        credentials: "include",
        body: JSON.stringify(ids),
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    if (res.ok) {
      console.log("added favorites ids");
      clearLSFavorites();
    } else {
      console.log("failed to add favorites ids");
    }
  } catch (error) {
    console.log(error);
  }
};
