import EventBoard from "../EventBoard";
import PageTitle from "../PageTitle";

import upcomingEvent from "../../upcoming-events.json";

import { Root } from "./App.styled";

const App = () => {
  return (
    <Root data-cmp='App'>
      <PageTitle title='24th Core Worlds Coalition Conference' />
      <EventBoard events={upcomingEvent} />
    </Root>
  );
};

export default App;
