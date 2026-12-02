#include "httplib.h"
#include <iostream>
#include <string>
#include <fstream>
 
void arquivo(std::string registro) {
    std::ofstream meuarquivo("registro.txt");
    meuarquivo << registro;
    meuarquivo.close();
};

void armazenarGasto(std::string tipo , std::string dia,std::string valor = "exemplo") {
    std::string text = "tipo de gasto " + tipo + " valor " + valor + " dia " + dia;
    arquivo(text);
};

int main() {
    httplib::Server svr;

    svr.Post("/enviar", [](const httplib::Request& req, httplib::Response& res) {
        if (req.has_param("tipo-registro")) {
            std::string tipoGasto = req.get_param_value("tipo-registro");
            std::string valorGasto = req.get_param_value("campo-valor");
            std::string calendario = req.get_param_value("calendario");

            std::cout << "Recebido do HTML: " << tipoGasto << std::endl;
            std::cout << "Recebido do HTML: " << valorGasto << std::endl;
            std::cout << "Recebido do HTML: " << calendario << std::endl;
            res.set_content("Ola, " + tipoGasto + "! Dados recebidos.", "text/plain");

            armazenarGasto(tipoGasto,calendario);
        }
    });

    std::cout << "Servidor rodando em http://localhost:8080\n";
    svr.listen("localhost", 8080);
    return 0;
}
