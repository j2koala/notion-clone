import api from "../../lib/api";
import { User } from "../users/user.entity";

export const authRepository = {
  async signup(
    name: string,
    email: string,
    password: string,
  ): Promise<{ user: User; token: string }> {
    const result = await api.post("/auth/signup", { name, email, password });
    // アクセストークンとは？？
    // アクセストークンは、ユーザーが認証された後に発行されるトークンで、ユーザーの認証情報を含んでいます。これを使用して、ユーザーが特定のリソースにアクセスすることを許可します。
    // result.dataは、APIからのレスポンスのデータ部分を指します。通常、APIからのレスポンスは、ステータスコードやヘッダーなどのメタ情報とともに、実際のデータが含まれています。result.dataは、そのデータ部分を取り出すために使用されます。
    const { user, token } = result.data;
    return { user: new User(user), token };
  },

  async signin(
    email: string,
    password: string,
  ): Promise<{ user: User; token: string }> {
    const result = await api.post("/auth/signin", { email, password });
    const { user, token } = result.data;
    return { user: new User(user), token };
  },
};
