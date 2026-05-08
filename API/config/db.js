import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

const sequelize = new Sequelize("postgres://postgres:3690@localhost:5432/postgres",
  {
    dialect: "postgres",
    logging: false,
  });

sequelize
  .authenticate()
  .then(() => console.log("Conexão com o banco de dados estabelecida"))
  .catch((err) => console.error("Erro ao conectar com o banco de dados", err));
export default sequelize;
