import { render, screen, fireEvent } from "@testing-library/react";
import Upcoming from "../pages/Upcoming";

test("opens modal on View Details", () => {
  render(<Upcoming />);
  fireEvent.click(screen.getAllByText("View Details")[0]);
  expect(screen.getByText(/Track Order/i)).toBeInTheDocument();
});
