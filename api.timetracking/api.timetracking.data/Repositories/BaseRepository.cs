using MySql.Data.MySqlClient;

namespace api.timetracking.data.Repositories
{
    public abstract class BaseRepository
    {
        private readonly MySQLConfiguration _connectionString;

        protected BaseRepository(MySQLConfiguration connectionString)
        {
            _connectionString = connectionString;
        }

        protected MySqlConnection DbConnection()
        {
            return new MySqlConnection(_connectionString.ConnectionString);
        }
    }
}
