import { fireEvent, render, screen } from "@testing-library/react-native";

import { ErrorScreen } from "@/components/error-screen";

test("calls retry when the user presses the retry button", async () => {
  const retry = jest.fn(() => Promise.resolve());
  await render(<ErrorScreen error={new Error("test")} retry={retry} />);

  await fireEvent.press(screen.getByRole("button", { name: "Prøv igjen" }));

  expect(retry).toHaveBeenCalledTimes(1);
});
