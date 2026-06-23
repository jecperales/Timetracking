using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using api.timetracking.data;
using api.timetracking.models;
using api.timetracking.data.Repositories;
using Microsoft.AspNetCore.Http.Metadata;

namespace api.timetracking.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TorresController : ControllerBase
    {
        private readonly ITorresRepository _torresRepository;

        public TorresController(ITorresRepository torresRepository)
        {
            _torresRepository = torresRepository;
        }

        [HttpGet]
        public async Task<IActionResult> GetAllTorres()
        {
            try
            {
                return Ok(await _torresRepository.GetAllTorres());
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error retrieving torres.", detail = ex.Message });
            }
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> FindById(int id)
        {
            try
            {
                var torre = await _torresRepository.FindById(id);
                if (torre == null)
                {
                    return NotFound(new { message = $"Torre with id {id} was not found." });
                }
                return Ok(torre);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error retrieving torre.", detail = ex.Message });
            }
        }


    }
}
