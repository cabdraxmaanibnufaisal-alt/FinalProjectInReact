import {ProfileForm} from "../components/ProfileForm";

export  function Profile() {
  return (
    <>
      <h1 className="text-3xl font-bold">My profile</h1>
      <p className="mb-6 mt-1 text-slate-600">
        This is what other people see when they view your skills.
      </p>
      <ProfileForm />
    </>
  );
}

export default Profile