#include "httplib.h"
#include <iostream>

int main() {
    httplib::Server svr;

    svr.Post("/enviar", [](const httplib::Request& req, httplib::Response& res) {
        if (req.has_param("nome")) {
            std::string nome = req.get_param_value("nome");
            std::cout << "Recebido do HTML: " << nome << std::endl;
            res.set_content("Ola, " + nome + "! Dados recebidos.", "text/plain");
        }
    });

    std::cout << "Servidor rodando em http://localhost:8080\n";
    svr.listen("localhost", 8080);
    return 0;
}
