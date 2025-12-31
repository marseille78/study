import { formatDistanceStrict } from "date-fns";

const formatEventDuration = (start: string, end: string): string => {
  return formatDistanceStrict(Date.parse(start), Date.parse(end));
};

export default formatEventDuration;
