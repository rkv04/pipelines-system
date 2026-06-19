import { useMutation } from "@tanstack/react-query";

import { authApi } from "../api/auth.api";
import { tokenStorage } from "../../../shared/api/apiClient";
import { notify } from "../../../shared/lib/notifications";
import { useNavigate } from "react-router-dom";


export const useRegister = () => {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: authApi.register,
    onSuccess: (data) => {
      tokenStorage.set(data.accessToken);
      notify.success('Регистрация прошла успешно');
      navigate('/login');
    }
  });
};