import UserCard from "../../components/UserCard/UserCard";
import MyNotices from "../../components/MyNotices/MyNotices";
import css from "./ProfilePage.module.css";

export default function ProfilePage() {
  return (
    <div className={`container ${css.profilePage}`}>
      <UserCard />
      <MyNotices />
    </div>
  );
}
