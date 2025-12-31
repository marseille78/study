import { Root } from "./PageTitle.styled";

export interface IPageTitleProps {
  title: string;
}

const PageTitle = ({ title }: IPageTitleProps) => {
  return <Root data-cmp='PageTitle'>{title}</Root>;
};

export default PageTitle;
