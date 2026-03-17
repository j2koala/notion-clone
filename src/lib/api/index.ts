import axios from "axios";

// Reactで環境変数読み込みは、import.meta.env.
const baseURL = import.meta.env.VITE_API_URL;
const api = axios.create({ baseURL });
//bodyとheaderリクエストにはヘッダとボディがある。ヘッダは設定や、認証情報、ボディには実際のデータが入る。
//リクエストのボディ部分でどのような形式で送るのか指定する。これはReactからaxiosを通してAPIにjsonの形式で送る
api.defaults.headers.common["Content-Type"] = "application/json";

export default api;
