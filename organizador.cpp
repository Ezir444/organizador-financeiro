#include <iostream>
#include <string>

using namespace std;

string RegistrarOrcamento(string tipo,float valor) {
    return "Foi gasto um valor de " + tipo + " de " + to_string(valor);
}

int main() {
    int escolha;
    float valor;
    string gasto;

    cout << "[1] - Registrar um gasto \n[2] - A receber";
    cin >> escolha;
    switch(escolha) {
        case 1:
            cout << "Infome o tipo de gasto, Aluguel, transporte etc...";
            cin >> gasto;
            cout << "Infome o valor: ";
            cin >> valor;
            cout << RegistrarOrcamento(gasto,valor);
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