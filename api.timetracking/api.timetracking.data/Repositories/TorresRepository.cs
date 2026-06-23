using api.timetracking.models;
using Dapper;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace api.timetracking.data.Repositories
{
    public class TorresRepository : BaseRepository, ITorresRepository
    {
        public TorresRepository(MySQLConfiguration connectionString) : base(connectionString)
        {
        }

        public async Task<cat_torres> FindById(int id)
        {
            var db = DbConnection();

            var sql = @"SELECT * FROM cat_torres WHERE id=@Id";

            return await db.QueryFirstOrDefaultAsync<cat_torres>(sql, new { Id = id });
        }

        public async Task<IEnumerable<cat_torres>> GetAllTorres()
        {
            var db = DbConnection();

            var sql = @"SELECT * FROM cat_torres";

            return await db.QueryAsync<cat_torres>(sql, new { });
        }
    }
}
