let title = document.getElementById('title');
let price = document.getElementById('price');
let taxes = document.getElementById('taxes');
let ads = document.getElementById('ads');
let discount = document.getElementById('discount');
let total = document.getElementById('total');
let count = document.getElementById('count');
let category = document.getElementById('category');
let submit = document.getElementById('submit');
let tableBody = document.getElementById('tableBody');

let mode = 'create';
let tmp;
let searchMode = 'title';

// حساب المجموع
function getTotal() {
    if (price.value !== '') {
        let result = (+price.value + +taxes.value + +ads.value) - +discount.value;
        total.innerHTML = result;
        total.style.background = '#040';
    } else {
        total.innerHTML = '';
        total.style.background = 'red';
    }
}

// جلب البيانات من localStorage
let dataPro = localStorage.product ? JSON.parse(localStorage.product) : [];

// إنشاء أو تعديل منتج
submit.onclick = function () {
    let newPro = {
        title: title.value.trim(),
        price: price.value,
        taxes: taxes.value,
        ads: ads.value,
        discount: discount.value,
        total: total.innerHTML,
        count: Number(count.value),
        category: category.value.trim(),
    };

    if (mode === 'create') {
        if (newPro.count > 1) {
            for (let i = 0; i < newPro.count; i++) {
                dataPro.push(newPro);
            }
        } else {
            dataPro.push(newPro);
        }
    } else {
        dataPro[tmp] = newPro;
        mode = 'create';
        submit.innerHTML = 'Create';
        count.style.display = 'block';
    }

    localStorage.setItem('product', JSON.stringify(dataPro));
    clearData();
    showData();
}

// مسح الحقول
function clearData() {
    title.value = '';
    price.value = '';
    taxes.value = '';
    ads.value = '';
    discount.value = '';
    total.innerHTML = '';
    count.value = '';
    category.value = '';
}

// عرض البيانات
function showData() {
    let table = '';
    for (let i = 0; i < dataPro.length; i++) {
        table += `
<tr>
    <td>${i + 1}</td>
    <td>${dataPro[i].title}</td>
    <td>${dataPro[i].price}</td>
    <td>${dataPro[i].taxes}</td>
    <td>${dataPro[i].ads}</td>
    <td>${dataPro[i].discount}</td>
    <td>${dataPro[i].total}</td>
    <td>${dataPro[i].category}</td>
    <td><button onclick="updateData(${i})">Update</button></td>
    <td><button onclick="deleteData(${i})">Delete</button></td>
</tr>
        `;
    }
    tableBody.innerHTML = table;

    // زر حذف الكل
    let deleteAll = document.getElementById('deleteAll');
    if (dataPro.length > 0) {
        if (!deleteAll) {
            let btn = document.createElement('button');
            btn.id = 'deleteAll';
            btn.innerHTML = `Delete All (${dataPro.length})`;
            btn.onclick = deleteAllData;
            document.querySelector('.crud').appendChild(btn);
        } else {
            deleteAll.innerHTML = `Delete All (${dataPro.length})`;
        }
    } else {
        if (deleteAll) deleteAll.remove();
    }
}

// حذف عنصر
function deleteData(i) {
    dataPro.splice(i, 1);
    localStorage.setItem('product', JSON.stringify(dataPro));
    showData();
}

// حذف الكل
function deleteAllData() {
    localStorage.removeItem('product');
    dataPro = [];
    showData();
}

// تعديل عنصر
function updateData(i) {
    title.value = dataPro[i].title;
    price.value = dataPro[i].price;
    taxes.value = dataPro[i].taxes;
    ads.value = dataPro[i].ads;
    discount.value = dataPro[i].discount;
    category.value = dataPro[i].category;
    getTotal();
    count.style.display = 'none';
    submit.innerHTML = 'Update';
    mode = 'update';
    tmp = i;
    scroll({
        top: 0,
        behavior: 'smooth'
    });
}

// البحث
document.getElementById('searchTitle').onclick = function () {
    searchMode = 'title';
    document.getElementById('searchblock').placeholder = 'Search by Title';
}

document.getElementById('searchcategory').onclick = function () {
    searchMode = 'category';
    document.getElementById('searchblock').placeholder = 'Search by Category';
}

document.getElementById('searchblock').onkeyup = function () {
    let value = this.value.toLowerCase();
    let table = '';
    for (let i = 0; i < dataPro.length; i++) {
        if (searchMode === 'title') {
            if (dataPro[i].title.toLowerCase().includes(value)) {
                table += `
<tr>
    <td>${i + 1}</td>
    <td>${dataPro[i].title}</td>
    <td>${dataPro[i].price}</td>
    <td>${dataPro[i].taxes}</td>
    <td>${dataPro[i].ads}</td>
    <td>${dataPro[i].discount}</td>
    <td>${dataPro[i].total}</td>
    <td>${dataPro[i].category}</td>
    <td><button onclick="updateData(${i})">Update</button></td>
    <td><button onclick="deleteData(${i})">Delete</button></td>
</tr>
                `;
            }
        } else {
            if (dataPro[i].category.toLowerCase().includes(value)) {
                table += `
<tr>
    <td>${i + 1}</td>
    <td>${dataPro[i].title}</td>
    <td>${dataPro[i].price}</td>
    <td>${dataPro[i].taxes}</td>
    <td>${dataPro[i].ads}</td>
    <td>${dataPro[i].discount}</td>
    <td>${dataPro[i].total}</td>
    <td>${dataPro[i].category}</td>
    <td><button onclick="updateData(${i})">Update</button></td>
    <td><button onclick="deleteData(${i})">Delete</button></td>
</tr>
                `;
            }
        }
    }
    tableBody.innerHTML = table;
}

// عرض البيانات عند تحميل الصفحة
showData();
