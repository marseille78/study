import {
  FaCalendarAlt,
  FaClock,
  FaMapMarkerAlt,
  FaUserAlt,
} from "react-icons/fa";
import { iconSize } from "../../constants";
import {
  Chip,
  EventName,
  Info,
  Root,
  type ChipPropsType,
} from "./Event.styled";

export interface IEventProps {
  name: string;
  location: string;
  speaker: string;
  type: ChipPropsType;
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
    <Root data-cmp='Event'>
      <EventName>{name}</EventName>
      <Info>
        <FaMapMarkerAlt size={iconSize.sm} />
        {location}
      </Info>
      <Info>
        <FaUserAlt size={iconSize.sm} />
        {speaker}
      </Info>
      <Info>
        <FaCalendarAlt size={iconSize.sm} />
        {start}
      </Info>
      <Info>
        <FaClock size={iconSize.sm} />
        {duration}
      </Info>
      <Chip $eventType={type}>{type}</Chip>
    </Root>
  );
};

export default Event;
