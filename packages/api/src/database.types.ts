export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      companies: {
        Row: {
          corp_code: string
          market: string | null
          name: string
          stock_code: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          corp_code: string
          market?: string | null
          name: string
          stock_code: string
          updated_at?: string
        }
        Update: {
          corp_code?: string
          market?: string | null
          name?: string
          stock_code?: string
          updated_at?: string
        }
        Relationships: []
      }
      devices: {
        Row: {
          created_at: string
          id: string
          platform: string | null
          push_token: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id: string
          platform?: string | null
          push_token?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          platform?: string | null
          push_token?: string | null
        }
        Relationships: []
      }
      dividends: {
        Row: {
          corp_code: string
          fiscal_year: number
          payout_pct: number | null
          per_share: number | null
          updated_at: string
          yield_pct: number | null
        }
        ComputedFields: never
        Insert: {
          corp_code: string
          fiscal_year: number
          payout_pct?: number | null
          per_share?: number | null
          updated_at?: string
          yield_pct?: number | null
        }
        Update: {
          corp_code?: string
          fiscal_year?: number
          payout_pct?: number | null
          per_share?: number | null
          updated_at?: string
          yield_pct?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "dividends_corp_code_fkey"
            columns: ["corp_code"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["corp_code"]
          },
        ]
      }
      financials: {
        Row: {
          corp_code: string
          fiscal_year: number
          is_consolidated: boolean
          net_income: number | null
          operating_profit: number | null
          revenue: number | null
          total_assets: number | null
          total_equity: number | null
          total_liabilities: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          corp_code: string
          fiscal_year: number
          is_consolidated: boolean
          net_income?: number | null
          operating_profit?: number | null
          revenue?: number | null
          total_assets?: number | null
          total_equity?: number | null
          total_liabilities?: number | null
          updated_at?: string
        }
        Update: {
          corp_code?: string
          fiscal_year?: number
          is_consolidated?: boolean
          net_income?: number | null
          operating_profit?: number | null
          revenue?: number | null
          total_assets?: number | null
          total_equity?: number | null
          total_liabilities?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "financials_corp_code_fkey"
            columns: ["corp_code"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["corp_code"]
          },
        ]
      }
      investor_aliases: {
        Row: {
          created_at: string
          investor_id: number | null
          raw_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          investor_id?: number | null
          raw_name: string
        }
        Update: {
          created_at?: string
          investor_id?: number | null
          raw_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "investor_aliases_investor_id_fkey"
            columns: ["investor_id"]
            isOneToOne: false
            referencedRelation: "investors"
            referencedColumns: ["id"]
          },
        ]
      }
      investors: {
        Row: {
          created_at: string
          id: number
          name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: never
          name: string
        }
        Update: {
          created_at?: string
          id?: never
          name?: string
        }
        Relationships: []
      }
      ownership_filings: {
        Row: {
          corp_code: string
          created_at: string
          ratio: number
          ratio_change: number
          rcept_no: string
          reason: string | null
          received_on: string
          report_type: string
          reporter_name: string
          shares: number
          shares_change: number
        }
        ComputedFields: never
        Insert: {
          corp_code: string
          created_at?: string
          ratio: number
          ratio_change: number
          rcept_no: string
          reason?: string | null
          received_on: string
          report_type: string
          reporter_name: string
          shares: number
          shares_change: number
        }
        Update: {
          corp_code?: string
          created_at?: string
          ratio?: number
          ratio_change?: number
          rcept_no?: string
          reason?: string | null
          received_on?: string
          report_type?: string
          reporter_name?: string
          shares?: number
          shares_change?: number
        }
        Relationships: [
          {
            foreignKeyName: "ownership_filings_corp_code_fkey"
            columns: ["corp_code"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["corp_code"]
          },
          {
            foreignKeyName: "ownership_filings_reporter_name_fkey"
            columns: ["reporter_name"]
            isOneToOne: false
            referencedRelation: "investor_aliases"
            referencedColumns: ["raw_name"]
          },
        ]
      }
      watched_companies: {
        Row: {
          corp_code: string
          created_at: string
          device_id: string
        }
        ComputedFields: never
        Insert: {
          corp_code: string
          created_at?: string
          device_id: string
        }
        Update: {
          corp_code?: string
          created_at?: string
          device_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "watched_companies_corp_code_fkey"
            columns: ["corp_code"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["corp_code"]
          },
          {
            foreignKeyName: "watched_companies_device_id_fkey"
            columns: ["device_id"]
            isOneToOne: false
            referencedRelation: "devices"
            referencedColumns: ["id"]
          },
        ]
      }
      watched_investors: {
        Row: {
          created_at: string
          device_id: string
          investor_id: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          device_id: string
          investor_id: number
        }
        Update: {
          created_at?: string
          device_id?: string
          investor_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "watched_investors_device_id_fkey"
            columns: ["device_id"]
            isOneToOne: false
            referencedRelation: "devices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "watched_investors_investor_id_fkey"
            columns: ["investor_id"]
            isOneToOne: false
            referencedRelation: "investors"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
