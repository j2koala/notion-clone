export class User {
  id!: string;
  email!: string;
  name!: string;

  constructor(data: User) {
    // Object.assignは、第一引数のオブジェクトに、第二引数以降のオブジェクトのプロパティをコピーするメソッド
    // この場合、thisはUserクラスのインスタンスを指し、dataはUserクラスのインスタンスから渡されたデータを指します。
    Object.assign(this, data);
  }
}
