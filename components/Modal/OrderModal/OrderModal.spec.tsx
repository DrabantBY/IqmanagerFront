import { render, screen } from "@testing-library/react";
import NewOrderModal from "./OrderModal";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { confStoreContent } from "../../../store/store";

const ReduxProvider = ({ children, reduxStore }) => (
  <Provider store={reduxStore}>{children}</Provider>
);

jest.mock("next/router", () => ({
  useRouter() {
    return {
      route: "/",
      pathname: "",
      query: "",
      asPath: "",
      locale: "ru",
    };
  },
}));

describe("order modal renders", () => {
  const store = configureStore(confStoreContent);
  const wrapper = ({ children }) => (
    <ReduxProvider reduxStore={store}>{children}</ReduxProvider>
  );

  it("renders the modal", () => {
    render(<NewOrderModal />, { wrapper });
    expect(screen.getByRole(/form/)).toBeInTheDocument();
  });
});
