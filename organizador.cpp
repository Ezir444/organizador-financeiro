#include <iostream>
#include <string>
#include <fstream>
#include <ctime>

using namespace std;

void Salvar(string resultado) {
    ofstream Myfile("registro.txt");
    Myfile << resultado;
}

string RegistrarOrcamento(string tipo,float valor) {
    return "Foi gasto um valor de " + tipo + " de " + to_string(valor);
}

int main() {
    int escolha;
    float valor;
    string gasto, ArmazenarRegistro;

    cout << "[1] - Registrar um gasto \n[2] - A receber";
    cin >> escolha;
    switch(escolha) {
        case 1:
            cout << "Infome o tipo de gasto, Aluguel, transporte etc...";
            cin >> gasto;
            cout << "Infome o valor: ";
            cin >> valor;
            ArmazenarRegistro = RegistrarOrcamento(gasto,valor);
            cout << ArmazenarRegistro;
            Salvar(ArmazenarRegistro);
            break;

        case 2:
            cout << "Informe o tipo de ganho, Sálario, décimo etc...";
            cin >> gasto;
            cout << "Informe o valor: ";
            cin >> valor;
            cout << RegistrarOrcamento(gasto,valor);
            break;
    }
    return 0;
}