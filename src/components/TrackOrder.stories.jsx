import TrackOrder from "./TrackOrder";

export default {
  title: "Components/TrackOrder",
  component: TrackOrder,
};

export const Scheduled = { args: { status: "Scheduled" } };
export const InProgress = { args: { status: "In Progress" } };
export const Completed = { args: { status: "Completed" } };
