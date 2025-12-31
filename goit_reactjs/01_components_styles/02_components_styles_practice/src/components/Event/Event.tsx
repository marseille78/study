import {
  FaCalendarAlt,
  FaClock,
  FaMapMarkerAlt,
  FaUserAlt,
} from "react-icons/fa";
import { iconSize } from "../../constants";
import css from "./Event.module.css";

export interface IEventProps {
  name: string;
  location: string;
  speaker: string;
  type: string;
  start: string;
  duration: string;
}

const Event = ({
  name,
  location,
  speaker,
  type,
  start,
  duration,
}: IEventProps) => {
  return (
    <div className={css.root}>
      <h2 className={css.title}>{name}</h2>
      <p className={css.info}>
        <FaMapMarkerAlt className={css.icon} size={iconSize.sm} />
        {location}
      </p>
      <p className={css.info}>
        <FaUserAlt className={css.icon} size={iconSize.sm} />
        {speaker}
      </p>
      <p className={css.info}>
        <FaCalendarAlt className={css.icon} size={iconSize.sm} />
        {start}
      </p>
      <p className={css.info}>
        <FaClock className={css.icon} size={iconSize.sm} />
        {duration}
      </p>
      <span className={`${css.chip} ${type}`}>{type}</span>
    </div>
  );
};

export default Event;
