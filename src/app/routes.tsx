import { createBrowserRouter } from "react-router";
import { MobileShell } from "./components/MobileShell";
import { HomeScreen } from "./components/HomeScreen";
import { PartifySwipeScreen } from "./components/PartifySwipeScreen";
import { PartyBrowseScreen } from "./components/PartyBrowseScreen";
import { MessagesScreen } from "./components/MessagesScreen";
import { MatchesScreen } from "./components/MatchesScreen";
import { ExpandedProfileScreen } from "./components/ExpandedProfileScreen";
import { ProfileDashboardScreen } from "./components/ProfileDashboardScreen";
import { PlaceholderScreen } from "./components/PlaceholderScreen";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: MobileShell,
    children: [
      { index: true, Component: HomeScreen },
      { path: "swipe", Component: PartifySwipeScreen },
      { path: "search", Component: PartyBrowseScreen },
      { path: "messages", Component: MessagesScreen },
      { path: "matches", Component: MatchesScreen },
      { path: "profile-view", Component: ExpandedProfileScreen },
      { path: "profile", Component: ProfileDashboardScreen },
    ],
  },
]);