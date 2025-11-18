import { config } from 'dotenv';
config();

// This will initialize and register all flows defined in their respective files.
import './flows/suggest-link-title-and-description';
import './flows/optimize-link-order';
import './ai-notifications-and-insights';
