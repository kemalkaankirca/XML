const express = require('express');
const multer = require('multer');
const xml2js = require('xml2js');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Configure multer for file upload
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        const uploadDir = 'uploads';
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir);
        }
        cb(null, uploadDir);
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname);
    }
});

const upload = multer({ 
    storage: storage,
    fileFilter: (req, file, cb) => {
        const allowedTypes = ['.xml', '.txt'];
        const ext = path.extname(file.originalname).toLowerCase();
        if (allowedTypes.includes(ext)) {
            cb(null, true);
        } else {
            cb(new Error('Sadece XML ve TXT dosyaları yüklenebilir!'));
        }
    }
});

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.post('/upload', upload.single('xmlFile'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'Dosya yüklenmedi!' });
        }

        const filePath = req.file.path;
        const xmlData = fs.readFileSync(filePath, 'utf8');

        // Parse XML
        const parser = new xml2js.Parser({
            explicitArray: false,
            ignoreAttrs: false,
            tagNameProcessors: [xml2js.processors.stripPrefix]
        });

        parser.parseString(xmlData, (err, result) => {
            if (err) {
                fs.unlinkSync(filePath); // Delete uploaded file
                return res.status(400).json({ error: 'XML parse hatası: ' + err.message });
            }

            // Extract reservation data
            const data = extractReservationData(result);

            // Delete uploaded file after processing
            fs.unlinkSync(filePath);

            res.json({
                success: true,
                data: data,
                rawXml: xmlData
            });
        });

    } catch (error) {
        console.error('Upload error:', error);
        res.status(500).json({ error: 'Sunucu hatası: ' + error.message });
    }
});

// Helper function to extract reservation data
function extractReservationData(xmlObj) {
    try {
        const body = xmlObj.Envelope?.Body;
        const reservation = body?.MultiUpdateReservation?.ri;

        if (!reservation) {
            throw new Error('Rezervasyon verisi bulunamadı');
        }

        const customer = reservation.customer?.CustomerForUpdate || {};
        const hotel = reservation.resHotel?.ResHotelForUpdate || {};

        return {
            voucher: reservation.Voucher || '-',
            source: reservation.source || '-',
            onlyHotel: reservation.OnlyHotel || '-',
            voucherNote: reservation.voucherNote || '-',
            customer: {
                subVoucher: customer.SubVoucher || '-',
                title: customer.Title || '-',
                name: customer.Name || '-',
                birthDate: customer.BirthDate || '-',
                passportNumber: customer.PassportNumber || '-',
                guidId: customer.GuidId || '-',
                email: customer.CustEmail || '-',
                phone: customer.CustPhone || '-'
            },
            hotel: {
                ordNum: hotel.OrdNum || '-',
                partnerId: hotel.PartnerID || '-',
                hotelCode: hotel.HotelCode || '-',
                checkIn: hotel.Cindate || '-',
                checkOut: hotel.CoutDate || '-',
                days: hotel.Day || '-',
                roomType: hotel.RoomTypeCode || '-',
                roomCode: hotel.RoomCode || '-',
                board: hotel.BoardCode || '-',
                adult: hotel.Adult || '-',
                child: hotel.Child || '-',
                infant: hotel.Infant || '-',
                roomCount: hotel.RoomCount || '-',
                sellDate: hotel.SellDate || '-',
                guidId: hotel.GuidId || '-'
            },
            transfer: {
                arrivalTransfer: hotel.ArrTrf || '-',
                departureTransfer: hotel.DepTrf || '-',
                arrivalType: hotel.ArrTransferType || '-',
                departureType: hotel.DepTransferType || '-',
                honeyMooners: hotel.HoneyMooners || '-'
            },
            pricing: {
                partnerPrice: hotel.PartnerPrice || '-',
                currency: hotel.PartnerPriceCurr || 'TRY'
            }
        };
    } catch (error) {
        console.error('Data extraction error:', error);
        throw error;
    }
}

app.listen(PORT, () => {
    console.log('');
    console.log('🚀 ========================================');
    console.log('🎉 REZERVASYON VIEWER BAŞLADI!');
    console.log('🌐 Tarayıcıda aç: http://localhost:' + PORT);
    console.log('⏹️  Durdurmak için: CTRL + C');
    console.log('=========================================');
    console.log('');
});
