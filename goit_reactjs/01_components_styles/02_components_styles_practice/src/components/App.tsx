import EventBoard from "./EventBoard";
import PageTitle from "./PageTitle";

import upcomingEvent from "../upcoming-events.json";

const App = () => {
  return (
    <div>
      <PageTitle title='24th Core Worlds Coalition Conference' />
      <EventBoard events={upcomingEvent} />
    </div>
  );
};

export default App;
