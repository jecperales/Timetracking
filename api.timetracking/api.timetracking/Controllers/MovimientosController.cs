using api.timetracking.data.Repositories;
using api.timetracking.models;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace api.timetracking.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class MovimientosController : ControllerBase
    {
        private readonly IMovimientoRepository _movimientosRepository;

        public MovimientosController(IMovimientoRepository movimientoRepository)
        {
            _movimientosRepository = movimientoRepository;
        }

        [HttpGet("Get/{id}")]
        public async Task<IActionResult> FindById(int id) 
        {
            try
            {
                return Ok(await _movimientosRepository.FindById(id));
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error retrieving movimientos.", detail = ex.Message });
            }
        }

        [HttpGet("Hist")]
        public async Task<IActionResult> FindAllByDate(int id_usuario, string f1, string f2, int id_proyecto, int id_perfil)
        {
            try
            {
                if (string.IsNullOrWhiteSpace(f1) || string.IsNullOrWhiteSpace(f2))
                {
                    return BadRequest(new { message = "Date range parameters f1 and f2 are required." });
                }
                return Ok(await _movimientosRepository.FindAllByDate(id_usuario, f1, f2, id_proyecto, id_perfil));
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error retrieving movimientos history.", detail = ex.Message });
            }
        }

        [HttpPost]
        public async Task<IActionResult> InsertMov([FromBody] movimientos mov) 
        {
            if (mov == null)
            {
                return BadRequest();
            }

            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            try
            {
                var created = await _movimientosRepository.InsertMovimiento(mov);
                return Created("Created", created);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error inserting movimiento.", detail = ex.Message });
            }
        }

        [HttpPut]
        public async Task<IActionResult> UpdateMov([FromBody] movimientos mov)
        {
            if (mov == null)
            {
                return BadRequest();
            }

            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            try
            {
                var res = await _movimientosRepository.UpdateMovimiento(mov);
                return Accepted(res);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error updating movimiento.", detail = ex.Message });
            }
        }

        [HttpDelete]
        public async Task<IActionResult> DeletMov(int id)
        {
            try
            {
                var res = await _movimientosRepository.DeleteMovimiento(id);
                return Accepted("Deleted", res);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error deleting movimiento.", detail = ex.Message });
            }
        }



    }
}
