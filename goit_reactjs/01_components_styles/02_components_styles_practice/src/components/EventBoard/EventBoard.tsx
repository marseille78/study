import { formatEventDuration, formatEventStart } from "../../utils";
import Event from "../Event";
import css from "./EventBoard.module.css";

export interface IEventBoardItem {
  name: string;
  location: string;
  speaker: string;
  type: string;
  time: {
    start: string;
    end: string;
  };
}

export interface IEventBoardProps {
  events: Array<IEventBoardItem>;
}

const EventBoard = ({ events }: IEventBoardProps) => {
  return (
    <div className={css.root}>
      {events.map(({ name, location, speaker, type, time }) => (
        <Event
          key={name}
          name={name}
          location={location}
          speaker={speaker}
          type={type}
          start={formatEventStart(time.start)}
          duration={formatEventDuration(time.start, time.end)}
        />
      ))}
    </div>
  );
};

export default EventBoard;
