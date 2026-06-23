using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using api.timetracking.models;
using Dapper;

namespace api.timetracking.data.Repositories
{
    public class TipoAtencionRepository : BaseRepository, ITipoAtencionRepository
    {
        public TipoAtencionRepository(MySQLConfiguration connectionString) : base(connectionString)
        {
        }

        public async Task<cat_atencion> FindById(int id)
        {
            var db = DbConnection();

            var sql = @"SELECT * FROM cat_atencion WHERE id=@Id";

            return await db.QueryFirstOrDefaultAsync<cat_atencion>(sql, new { Id = id });
        }

        public async Task<IEnumerable<cat_atencion>> GetAllTipoAtencion()
        {
            var db = DbConnection();

            var sql = @"SELECT * FROM cat_atencion";

            return await db.QueryAsync<cat_atencion>(sql, new { });
        }
    }
}
