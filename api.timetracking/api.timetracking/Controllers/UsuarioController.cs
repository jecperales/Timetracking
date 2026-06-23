using api.timetracking.data.Repositories;
using api.timetracking.models;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace api.timetracking.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UsuarioController : ControllerBase
    {
        private readonly IUsuarioRepository _usuarioRepository;


        public UsuarioController(IUsuarioRepository usuarioRepository)
        {
            _usuarioRepository = usuarioRepository;
        }

        [HttpGet]
        public async Task<IActionResult> GetAllUsers()
        {
            try
            {
                return Ok(await _usuarioRepository.GetAllUsuarios());
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error retrieving users.", detail = ex.Message });
            }
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> FindById(int id)
        {
            try
            {
                var usuario = await _usuarioRepository.FindById(id);
                if (usuario == null)
                {
                    return NotFound(new { message = $"User with id {id} was not found." });
                }
                return Ok(usuario);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error retrieving user.", detail = ex.Message });
            }
        }

        [HttpGet("Auth")]
        public async Task<IActionResult> Auth(string user, string password)
        {
            try
            {
                if (string.IsNullOrWhiteSpace(user) || string.IsNullOrWhiteSpace(password))
                {
                    return BadRequest(new { message = "User and password are required." });
                }
                return Ok(await _usuarioRepository.Auth(user, password));
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error during authentication.", detail = ex.Message });
            }
        }

        [HttpPost]
        public async Task<IActionResult> CreateUsuario([FromBody] Usuario usuario) 
        {
            if (usuario == null)
            {
                return BadRequest();
            }

            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            try
            {
                var created = await _usuarioRepository.InsertUsuario(usuario);
                return Created("Created", created);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error creating user.", detail = ex.Message });
            }
        }

        [HttpPut]
        public async Task<IActionResult> UpdateUsuario([FromBody] Usuario usuario)
        {
            if (usuario == null)
            {
                return BadRequest();
            }

            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            try
            {
                await _usuarioRepository.UpdateUsuario(usuario);
                return NoContent();
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error updating user.", detail = ex.Message });
            }
        }

        [HttpDelete]
        public async Task<IActionResult> DeleteUsuario(Usuario usuario)
        {
            try
            {
                await _usuarioRepository.DeleteUsuario(new Usuario { id = usuario.id });
                return NoContent();
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error deleting user.", detail = ex.Message });
            }
        }


    }
}
