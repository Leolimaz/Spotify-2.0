using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.FileProviders;
using Sportify_2.Context;

var builder = WebApplication.CreateBuilder(args);

// ======================
// Configuração do Banco
// ======================
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("ConexaoPadrao")));

// ======================
// Serviços da API
// ======================
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// ======================
// Configuração CORS
// ======================
// Permite qualquer frontend acessar a API durante desenvolvimento
builder.Services.AddCors(options =>
{
    options.AddPolicy("CorsPolicy", policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});

var app = builder.Build();

// ======================
// Swagger
// ======================
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

// ======================
// Pasta uploads
// ======================
var uploadsPath = Path.Combine(Directory.GetCurrentDirectory(), "uploads");
if (!Directory.Exists(uploadsPath))
    Directory.CreateDirectory(uploadsPath);

app.UseStaticFiles(new StaticFileOptions
{
    FileProvider = new PhysicalFileProvider(uploadsPath),
    RequestPath = "/uploads"
});

// ======================
// Middleware
// ======================
app.UseHttpsRedirection();
app.UseAuthorization();

// ======================
// Ativa CORS
// ======================
app.UseCors("CorsPolicy");

// ======================
// Map Controllers
// ======================
app.MapControllers();

app.Run();
