import axios from 'axios';
import dotenv from 'dotenv';


dotenv.config();

type JsonRpcResponse<T> = {
  result: T;
  error?: any;
};

const getOdooConfig = () => ({
  url: process.env.ODOO_URL,
  db: process.env.ODOO_DB,
  user: process.env.ODOO_USER,
  password: process.env.ODOO_PASSWORD,
});

export async function odooLogin(): Promise<number> {
  const { url, db, user, password } = getOdooConfig();

  if (!url) {
    throw new Error("La URL de Odoo no está definida en el .env");
  }

  const { data } = await axios.post<JsonRpcResponse<number>>(
    `${url}/jsonrpc`,
    {
      jsonrpc: '2.0',
      method: 'call',
      params: {
        service: 'common',
        method: 'login',
        args: [db, user, password]
      },
      id: 1
    }
  );

  if (data.error) throw new Error(JSON.stringify(data.error));
  return data.result;
}

export async function odooSearchRead<T>(
  uid: number,
  model: string,
  domain: any[] = [],
  fields: string[] = []
): Promise<T[]> {
  const { url, db, password } = getOdooConfig();

  const { data } = await axios.post<JsonRpcResponse<T[]>>(
    `${url}/jsonrpc`,
    {
      jsonrpc: '2.0',
      method: 'call',
      params: {
        service: 'object',
        method: 'execute_kw',
        args: [
          db, 
          uid, 
          password, 
          model, 
          'search_read', 
          [domain], 
          { fields }
        ]
      },
      id: 1
    }
  );

  if (data.error) throw new Error(JSON.stringify(data.error));
  return data.result;
}