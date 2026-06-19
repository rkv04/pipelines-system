import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { authApi } from "../api/auth.api";
import { tokenStorage } from "../../../shared/api/apiClient";


export const useLogin = () => {
  const navigate = useNavigate();
  
  return useMutation({
    mutationFn: authApi.login,
    onSuccess: (data) => {
      tokenStorage.set(data.accessToken);
      navigate('/');
    }
  })
};