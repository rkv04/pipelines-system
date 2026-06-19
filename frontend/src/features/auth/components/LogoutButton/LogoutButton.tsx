import { useNavigate } from "react-router-dom";
import { useLogout } from "../../hooks/useLogout";
import { Button } from "@mantine/core";


const LogoutButton = () => {
  const navigate = useNavigate();

  const { mutate, isPending } = useLogout();

  const logout = () => {
    mutate(undefined, {
      onSettled: () => {
        navigate('/login');
      }
    })
  }

  return (
    <Button variant="default" onClick={logout} loading={isPending}>
      Выйти
    </Button>
  );
};

export default LogoutButton;