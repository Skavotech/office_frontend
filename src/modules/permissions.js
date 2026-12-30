export const permissions = {
  employee: ['employee.view', 'employee.create', 'employee.edit', 'employee.delete'],
  task: ['task.view', 'task.create', 'task.assign', 'task.edit', 'task.delete'],
  attendance: ['attendance.view', 'attendance.edit', 'attendance.approve'],
  leave: ['leave.view', 'leave.create', 'leave.approve', 'leave.configure'],
  project: ['project.view', 'project.create', 'project.edit', 'project.assign'],
  reports: ['report.view', 'report.export'],
}

export const rolePermissions = {
  admin: Object.values(permissions).flat(),
  hr: [...permissions.employee, ...permissions.attendance, ...permissions.leave, 'report.view', 'report.export'],
  manager: ['employee.view', 'task.view', 'task.create', 'task.assign', 'task.edit', 'attendance.view', 'leave.view', 'project.view', 'project.edit', 'report.view'],
  employee: ['employee.view', 'task.view', 'task.edit', 'attendance.view', 'attendance.edit', 'leave.view', 'leave.create', 'project.view'],
  sales: ['lead.view', 'lead.create', 'lead.edit', 'follow-up.create', 'customer.view', 'opportunity.create', 'quotation.create', 'sales-target.view', 'report.view'],
  marketing: ['campaign.view', 'campaign.create', 'campaign.edit', 'content.create', 'content.edit', 'seo.view', 'social-post.create', 'report.view'],
  developer: ['project.view', 'task.view', 'task.edit', 'sprint.view', 'bug.create', 'bug.edit', 'code.view', 'pull-request.create', 'code-review.view', 'time-log.create'],
  tester: ['project.view', 'test-case.view', 'test-case.create', 'test-execution.create', 'bug.view', 'bug.create', 'regression.run', 'test-report.view', 'release.view'],
  designer: ['project.view', 'design-task.view', 'design-task.create', 'design-file.view', 'design-file.create', 'feedback.view', 'approval.create', 'revision.create', 'work-log.create'],
}
