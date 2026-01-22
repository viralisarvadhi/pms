import {
    getEmployeeWorkReport,
    getProjectCostReport,
    getMonthlySummaryReport,
    getTaskCompletionReport
} from './report.service.js';

export const employeeWorkReportController = async (req, res, next) => {
    try {
        console.debug('REPORT: employeeWorkReport called params.userId=', req.params.userId, ' req.user=', req.user);

        const page = Number(req.query.page || 1);
        const limit = Number(req.query.limit || 10);

        const data = await getEmployeeWorkReport(req.params.userId, req.user, page, limit);

        res.json({
            status: 'success',
            data
        });
    } catch (error) {
        next(error);
    }
};

export const projectCostReportController = async (req, res, next) => {
    try {
        const data = await getProjectCostReport(
            req.params.projectId,
            req.user
        );

        res.json({
            status: 'success',
            data
        });
    } catch (error) {
        next(error);
    }
};

export const monthlySummaryReportController = async (req, res, next) => {
    try {
        const { year, month } = req.query;

        const data = await getMonthlySummaryReport(year, month);

        res.json({
            status: 'success',
            data
        });
    } catch (error) {
        next(error);
    }
};

export const taskCompletionReportController = async (req, res, next) => {
  try {
    const data = await getTaskCompletionReport(req.params.projectId);

    res.json({
      status: 'success',
      data
    });
  } catch (err) {
    next(err);
  }
};
