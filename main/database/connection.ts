// SQLite connection adapter placeholder.
export type DatabaseConnection = {
  filename: string;
};

export function createConnection(filename: string): DatabaseConnection {
  // TODO: replace with sqlite driver and singleton connection.
  return { filename };
}
