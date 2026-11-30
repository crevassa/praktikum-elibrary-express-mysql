const RequestService = require('../services/request.service');
const AppError = require('../utils/app-error.util');
class RequestController {
    async submitProposal(req, res, next) {
        try {
            const { title, author_name, reason } = req.body;
            const userId = req.session.user.id;
            await RequestService.createRequest(userId, title, author_name, reason);
            res.redirect('/dashboard');
        } catch (error) { next(error); }
    }

    async updateStatus(req, res, next) {
        try {
            const { id } = req.params;
            const { status } = req.body;
            const updated = await RequestService.updateRequestStatus(id, status);
            if (!updated) {
                throw new AppError('Usulan buku tidak ditemukan', 404);
            }
            if (req.originalUrl.startsWith('/api/')) {
                return res.status(200).json({ status: 'success', message: `Status usulan berhasil diubah menjadi ${status}` });
            }
            res.redirect('/dashboard');
        } catch (error) { next(error); }
    }
}
module.exports = new RequestController();
