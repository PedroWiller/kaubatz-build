async function getProperties() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, nome: 'Imóvel 1', endereco: 'Rua A, 123' },
        { id: 2, nome: 'Imóvel 2', endereco: 'Avenida B, 456' }
      ]);
    }, 1000);
  });
}

async function getPropertyById(id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
      }
      );
    }, 1);
  });
}

async function deleteProperty(id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
       { id: 1, nome: 'Imóvel 1', endereco: 'Rua A, 123' },
      ]);
    }, 1);
  });
}

export {
  getProperties,
  getPropertyById,
  deleteProperty
};
