import css from "./PageTitle.module.css";

export interface IPageTitleProps {
  title: string;
}

const PageTitle = ({ title }: IPageTitleProps) => {
  return <h1 className={css.root}>{title}</h1>;
};

export default PageTitle;
