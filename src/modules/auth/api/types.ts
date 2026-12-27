
export type SignInPayload = {
  email: string;
  password: string;
};

export type SignInResponse = {
  id: string;
  name: string;
  email: string;
};

export type ResponseError = {
  code: string;
  error: string;
};

export type SignUpPayload = {
  first_name: string;
  email: string;
  password: string;
}

export type VerifyCodePayload = {
  code: string;
  email: string;
  password: string;
}

export type VerifyCodeResponse = {
  id: string;
  email: string;
  name: string;
}