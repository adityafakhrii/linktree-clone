import UserProfile from './user-profile';

export default function UserProfilePage({
  params,
}: {
  params: { username: string };
}) {
  return <UserProfile username={params.username} />;
}
