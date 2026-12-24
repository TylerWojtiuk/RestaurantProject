import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import ProtectedRoute from "../components/ProtectedRoute";
import { AuthProvider } from "../context/AuthContext";
import Login from "../pages/Login";

beforeEach(() => localStorage.clear());

const setup = () =>
  render(
    <MemoryRouter initialEntries={["/cart"]}>
      <AuthProvider>
        <Routes>
          <Route path="/cart" element={<ProtectedRoute><p>Private cart</p></ProtectedRoute>} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </AuthProvider>
    </MemoryRouter>
  );

test("shows an error for a bad email", () => {
  setup();
  fireEvent.click(screen.getByRole("button", { name: "Sign in" }));
  expect(screen.getByRole("alert")).toHaveTextContent("Enter a valid email address.");
});

test("redirects to login, then back after signing in", async () => {
  setup();
  userEvent.type(screen.getByLabelText("Email"), "a@b.com");
  userEvent.type(screen.getByLabelText("Password"), "secret1");
  fireEvent.click(screen.getByRole("button", { name: "Sign in" }));
  expect(await screen.findByText("Private cart")).toBeInTheDocument();
});
