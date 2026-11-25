// backend/src/modules/home/home.controller.ts
import { Controller, Get } from '@nestjs/common';
import { HomeService } from './home.service';

@Controller('dashboard')
export class HomeController {
  constructor(private readonly homeService: HomeService) {}

  /**
   * Obtiene todos los datos unificados del Dashboard:
   * Métricas, Gráficas, Actividad Reciente y Estado de Red
   */
  @Get('charts')
  async getDashboardCharts() {
    return await this.homeService.getHomeDashboardData();
  }

  /**
   * Endpoint dedicado si el componente RecentActivity 
   * realiza su propio pooling o consulta independiente
   */
  @Get('recent-activity')
  async getRecentActivity() {
    const dashboardData = await this.homeService.getHomeDashboardData();
    return dashboardData.recentActivity;
  }
}