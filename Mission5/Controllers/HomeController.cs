using System.Diagnostics;
using Microsoft.AspNetCore.Mvc;
using Mission5.Models;

namespace Mission5.Controllers;

public class HomeController : Controller
{
    public IActionResult Index()
    {
        return View();
    }

    //Changed the controller here to go to the Calculator view rather than privacy
    public IActionResult Calculator()
    {
        return View();
    }

    [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
    public IActionResult Error()
    {
        return View(new ErrorViewModel { RequestId = Activity.Current?.Id ?? HttpContext.TraceIdentifier });
    }
}