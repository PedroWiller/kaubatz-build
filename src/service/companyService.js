async function getCompanies() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, nome: 'Empresa ABC', endereco: 'Rua XYZ, 123' },
        { id: 2, nome: 'Empresa XYZ', endereco: 'Avenida ABC, 456' }
      ]);
    }, 1000);
  });
}

async function getCompanyById(id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        id,
        nome: "batata",
        cnpj: "12312312312312",
        endereco: "Rua XYZ, 123",
        numero: "11",
        bairro: "Jd Pulicano",
        cidade: "Franca",
        estado: "São Paulo",
        cep: "14406-749",
        dataAbertura: "1987-11-08",
        telefone: "37041227",
        email: "pedrowiller25@gmail.com",
        responsavel: "pedro",
      }
      );
    }, 1);
  });
}

async function deleteCompany(id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, nome: 'Empresa ABC', endereco: 'Rua XYZ, 123' },
      ]);
    }, 1);
  });
}

export {
  getCompanies,
  getCompanyById,
  deleteCompany
};
