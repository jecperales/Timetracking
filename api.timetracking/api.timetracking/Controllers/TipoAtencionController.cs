using api.timetracking.data.Repositories;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace api.timetracking.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TipoAtencionController : ControllerBase
    {
        private readonly ITipoAtencionRepository _tipoAtencionRepository;

        public TipoAtencionController(ITipoAtencionRepository tipoAtencionRepository)
        {
            _tipoAtencionRepository = tipoAtencionRepository;       
        }

        [HttpGet]
        public async Task<IActionResult> GetAllTipoAtencion()
        {
            try
            {
                return Ok(await _tipoAtencionRepository.GetAllTipoAtencion());
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error retrieving tipo atencion.", detail = ex.Message });
            }
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> FindById(int id)
        {
            try
            {
                var tipoAtencion = await _tipoAtencionRepository.FindById(id);
                if (tipoAtencion == null)
                {
                    return NotFound(new { message = $"Tipo atencion with id {id} was not found." });
                }
                return Ok(tipoAtencion);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error retrieving tipo atencion.", detail = ex.Message });
            }
        }
    }
}
