const express = require('express');
const bodyParser = require('body-parser');
const mysql = require('mysql');
const connect = require('./config/db');
const app = express();
const Validator = require('validatorjs');

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));


function validationData(data) {
    const body = {
        title : data.title,
        status : data.status,
        priority : data.priority,
        description : data.description,
    }
     const rules = {
        'title':'required',
        'status':'required|in:pending,progress,done',
        'priority':'required|in:low,medium,high',
    }

    const msgValidation = {
        'required.title':'Title wajib diisi',
        'required.status':'Status wajib diisi',
        'in.status':'Status harus pending, progress, done',
        'required.priority':'Priority wajib diisi',
        'in.priority':'Priority harus low, medium, high',
    }

    const validation = new Validator(body, rules, msgValidation);

    return validation;
}

/** Get list delivery */
app.get('/api/delivery', (req, res) => {
    const pageRaw = Number.parseInt(req.query.page, 10);
    const limitRaw = Number.parseInt(req.query.limit, 10);

    const page = Number.isFinite(pageRaw) && pageRaw > 0 ? pageRaw : 1;
    const limit = Number.isFinite(limitRaw) && limitRaw > 0 ? limitRaw : 10;

    const sortBy = req.query.sortBy || 'id';
    const sortOrder = req.query.sortOrder?.toLocaleLowerCase() === 'desc' ? 'DESC' : 'ASC';

    const offset = (page - 1) * limit;

    connect.query('SELECT COUNT(*) AS total FROM trx_food_delivery', (countErr, countRows) => {
        if (countErr) {
            console.error(countErr);
            return res.status(500).json({ error: 'Internal Server Error' });
        }

        const total = countRows?.[0]?.total ?? 0;
        const totalPages = Math.ceil(total / limit);

        const safeSortBy = mysql.escapeId(sortBy);
        const sql = `SELECT * FROM trx_food_delivery ORDER BY ${safeSortBy} ${sortOrder} LIMIT ? OFFSET ?`;

        connect.query(sql, [limit, offset], (rowsErr, rows) => {
            if (rowsErr) {
                console.error(rowsErr);
                return res.status(500).json({ error: `${rowsErr}` });
            }

            res.status(200).json({
                message: 'Data retrieved successfully',
                data: rows,
                total: total,
                page: page,
                limit: limit,
                totalPages: totalPages,
            });
        });
    });
});

/** create data */
app.post('/api/delivery', (req, res) => {
    const data = req.body;

    const body =  {
        title : data.title,
        status : data.status,
        priority : data.priority,
        description : data.description,
        created_at : new Date()
    }

    const validation = validationData(data);
   
    validation.passes();
    validation.fails();
    if (validation.fails()) {
        return res.status(400).json({ error: validation.errors.all() });
    }

    connect.query('INSERT INTO trx_food_delivery SET ?', [body], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Internal Server Error' });
        }
        res.status(200).json({ message: 'Data created successfully' });
    });
})

/** get detail data */
app.get('/api/delivery/:id', (req, res) => {
    const id = req.params.id;
    connect.query('SELECT * FROM trx_food_delivery WHERE id = ?', [id], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Internal Server Error' });
        }

        if(result.length === 0) {
            return res.status(404).json({ error: 'Data tidak ditemukan' });
        }
        res.status(200).json(result);
    });
})

/** update data */
app.put('/api/delivery/:id', (req, res) => {
    const id = req.params.id;
    const data = req.body;

    const body =  {
        title : data.title,
        status : data.status,
        priority : data.priority,
        description : data.description,
        updated_at : new Date()
    }

    const validation = validationData(data);
   
    validation.passes();
    validation.fails();
    if (validation.fails()) {
        return res.status(400).json({ error: validation.errors.all() });
    }

    const cekData = `SELECT * FROM trx_food_delivery WHERE id = ?`;
    connect.query(cekData, [id], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Internal Server Error' });
        }
        if (result.length === 0) {
            return res.status(404).json({ error: 'Data gagal diupdate, tidak berhasil ditemukan' });
        }

         connect.query('UPDATE trx_food_delivery SET ? WHERE id = ?', [body, id], (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).json({ error: 'Internal Server Error' });
            }
            res.status(200).json({ message: 'Data berhasil diupdate' });
        });
    });

   
})

/** Delete data */
app.delete('/api/delivery/:id', (req, res) => {
    const id = req.params.id;

    const cekData = `SELECT * FROM trx_food_delivery WHERE id = ?`;
    connect.query(cekData, [id], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Internal Server Error' });
        }
        if (result.length === 0) {
            return res.status(404).json({ error: 'Data gagal dihapus, tidak berhasil ditemukan' });
        }
        connect.query('DELETE FROM trx_food_delivery WHERE id = ?', [id], (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).json({ error: 'Internal Server Error' });
            }
            res.status(200).json({ message: 'Data berhasil dihapus' });
        });
    });

})

app.listen(3000, () => {
    console.log(`Server is running...`);
});
